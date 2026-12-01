import { useState } from "react";
import { Baby, ArrowRight, UserPlus, Lock } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

export default function ChildSetupPage() {
  const [inviteCode, setInviteCode] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!inviteCode || !username || !password) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      // 1. Verify invite code exists
      const { data: child, error: childError } = await supabase
        .from("children")
        .select("id")
        .eq("invite_code", inviteCode)
        .maybeSingle();

      if (childError || !child) {
        throw new Error("Invalid setup code.");
      }

      // We must make sure the adult is logged out before signing up the child
      await logout();

      // 2. Register via Supabase Auth with pseudo-email
      const pseudoEmail = `${username.toLowerCase().trim()}@kids.lifesync.app`;
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: pseudoEmail,
        password: password,
        options: {
          data: {
            display_name: username,
            role: "child"
          }
        }
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("Registration failed.");

      // 3. Update users table role (since triggers handle standard insert)
      await supabase.from("users").update({ role: "child" }).eq("id", authData.user.id);

      // 4. Update children table to link user_id and remove invite code
      await supabase
        .from("children")
        .update({ 
          user_id: authData.user.id,
          invite_code: null
        })
        .eq("id", child.id);

      navigate("/"); // It will route to ChildDashboard based on role
    } catch (err: any) {
      setError(err.message || "An error occurred during setup.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-950">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-4">
            <Baby className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-center">Kid's Setup</h1>
          <p className="text-slate-400 text-center text-sm mt-2">Enter the setup code given by your parents to create your account.</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl text-sm mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSetup} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-300 ml-1">Setup Code</label>
            <div className="relative mt-1">
              <input 
                type="text" 
                value={inviteCode}
                onChange={e => setInviteCode(e.target.value.toUpperCase())}
                placeholder="e.g. A1B2C3" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pl-11 focus:ring-2 focus:ring-amber-500 transition-all font-mono uppercase tracking-widest"
              />
              <Lock className="w-5 h-5 text-slate-500 absolute left-4 top-3.5" />
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-slate-300 ml-1">Pick a Username</label>
            <div className="relative mt-1">
              <input 
                type="text" 
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="timmy123" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pl-11 focus:ring-2 focus:ring-amber-500 transition-all"
              />
              <UserPlus className="w-5 h-5 text-slate-500 absolute left-4 top-3.5" />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-300 ml-1">Secret Password</label>
            <div className="relative mt-1">
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 pl-11 focus:ring-2 focus:ring-amber-500 transition-all"
              />
              <Lock className="w-5 h-5 text-slate-500 absolute left-4 top-3.5" />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl flex items-center justify-center gap-2 mt-8 transition-colors disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Account"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
