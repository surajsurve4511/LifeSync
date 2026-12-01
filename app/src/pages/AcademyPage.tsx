import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SkeletonLoader } from "@/components/shared/SkeletonLoader";
import { useAcademyProgress, useUpdateAcademyProgress } from "@/hooks/api/useSettings";

export default function AcademyPage() {
  const { data, isLoading } = useAcademyProgress();
  const updateProgress = useUpdateAcademyProgress();
  const courses = (data as any[]) || [];

  const defaultCourses = [
    { id: "communication", title: "Communication 101", description: "Master the art of effective communication as a couple", icon: "🗣️" },
    { id: "finances", title: "Financial Planning Basics", description: "Learn to manage money together and build wealth", icon: "💰" },
    { id: "conflict", title: "Conflict Resolution", description: "Turn disagreements into growth opportunities", icon: "🤝" },
    { id: "intimacy", title: "Building Intimacy", description: "Deepen your emotional and physical connection", icon: "❤️" },
    { id: "parenting", title: "Parenting Together", description: "Become aligned parenting partners", icon: "👶" },
  ];

  const getCourseProgress = (courseId: string) => {
    const found = courses.find((c: any) => c.courseId === courseId || c.id === courseId);
    return found?.progress || 0;
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center"><GraduationCap className="w-5 h-5 text-white" /></div>
        <div><h1 className="font-display text-2xl font-bold">Academy</h1><p className="text-sm text-muted-foreground">Learn and grow together</p></div>
      </div>
      {isLoading ? <SkeletonLoader className="h-48" /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {defaultCourses.map(course => {
            const progress = getCourseProgress(course.id);
            return (
              <Card key={course.id} className="pillar-card hover:shadow-md transition-shadow">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{course.icon}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{course.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{course.description}</p>
                      <div className="mt-3">
                        <div className="flex justify-between text-xs mb-1"><span>{progress}%</span>{progress === 100 && <Badge className="text-[10px] bg-green-500">Complete</Badge>}</div>
                        <Progress value={progress} className="h-2" />
                      </div>
                      {progress < 100 && (
                        <button className="mt-2 text-xs text-primary font-medium hover:underline"
                          onClick={() => updateProgress.mutate({ courseId: course.id, progress: Math.min(progress + 20, 100) })}>
                          {progress === 0 ? 'Start Course' : 'Continue'}
                        </button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
