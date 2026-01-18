import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertProjectSchema, type ReachOutInput, type Project } from "@shared/schema";
import { api } from "@shared/routes";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Card, CardContent, CardHeader, CardTitle, CardDescription 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage 
} from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader2, Send, Plus, Users, Briefcase, Mail, ExternalLink, MessageSquare } from "lucide-react";
import { Navigation } from "@/components/Navigation";

export default function Admin() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("projects");

  // Queries
  const { data: projects, isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: [api.projects.list.path],
  });

  const { data: subscribers, isLoading: subscribersLoading } = useQuery({
    queryKey: [api.subscribers.list.path],
  });

  const { data: inquiries, isLoading: inquiriesLoading } = useQuery({
    queryKey: [api.inquiries.list.path],
  });

  // Mutations
  const projectMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", api.projects.create.path, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.projects.list.path] });
      toast({ title: "Success", description: "Project uploaded successfully" });
      projectForm.reset();
    },
  });

  const reachOutMutation = useMutation({
    mutationFn: async (data: ReachOutInput) => {
      return await apiRequest("POST", api.subscribers.reachOut.path, data);
    },
    onSuccess: (res: any) => {
      toast({ title: "Sent", description: res.message });
      reachOutForm.reset();
    },
  });

  // Forms
  const projectForm = useForm({
    resolver: zodResolver(insertProjectSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      imageUrl: "",
      liveUrl: "",
      caseStudyUrl: "",
      isFeatured: true,
    },
  });

  const reachOutForm = useForm<ReachOutInput>({
    defaultValues: {
      subject: "",
      content: "",
    },
  });

  return (
    <div className="min-h-screen bg-background text-foreground pt-32">
      <Navigation />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl font-bold font-display mb-2 text-white">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your portfolio, messages, and clients.</p>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white/5 border border-white/10 p-1">
            <TabsTrigger value="projects" className="gap-2">
              <Briefcase className="w-4 h-4" />
              Projects
            </TabsTrigger>
            <TabsTrigger value="messages" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              Messages
            </TabsTrigger>
            <TabsTrigger value="clients" className="gap-2">
              <Users className="w-4 h-4" />
              Clients
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1 bg-white/5 border-white/10 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white">New Project</CardTitle>
                  <CardDescription>Upload a new showcase project to your portfolio.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...projectForm}>
                    <form onSubmit={projectForm.handleSubmit((data) => projectMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={projectForm.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Title</FormLabel>
                            <FormControl><Input placeholder="Project Title" {...field} className="bg-white/5 border-white/10 text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={projectForm.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Category</FormLabel>
                            <FormControl><Input placeholder="e.g. Web Design" {...field} className="bg-white/5 border-white/10 text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={projectForm.control}
                        name="imageUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Image URL</FormLabel>
                            <FormControl><Input placeholder="https://unsplash.com/..." {...field} className="bg-white/5 border-white/10 text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={projectForm.control}
                        name="liveUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Live Project Link</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} className="bg-white/5 border-white/10 text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={projectForm.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Description</FormLabel>
                            <FormControl><Textarea placeholder="Short overview..." {...field} className="bg-white/5 border-white/10 min-h-[100px] text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" disabled={projectMutation.isPending}>
                        {projectMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                        Publish Project
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white">Portfolio Overview</CardTitle>
                  <CardDescription>All your published work.</CardDescription>
                </CardHeader>
                <CardContent>
                  {projectsLoading ? (
                    <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {projects?.map((project: Project) => (
                        <div key={project.id} className="p-4 rounded-xl bg-white/5 border border-white/5 flex gap-4">
                          <img src={project.imageUrl} className="w-20 h-20 rounded-lg object-cover" />
                          <div className="flex-1">
                            <h4 className="font-bold text-white">{project.title}</h4>
                            <p className="text-xs text-muted-foreground mb-2">{project.category}</p>
                            {project.liveUrl && (
                              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-primary flex items-center gap-1 hover:underline">
                                <ExternalLink className="w-3 h-3" /> Live Link
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="messages" className="space-y-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-white">Client Messages</CardTitle>
                <CardDescription>Direct inquiries from your contact form.</CardDescription>
              </CardHeader>
              <CardContent>
                {inquiriesLoading ? (
                  <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
                ) : (
                  <div className="space-y-4">
                    {Array.isArray(inquiries) && inquiries.map((inquiry: any) => (
                      <div key={inquiry.id} className="p-6 rounded-2xl bg-white/5 border border-white/5">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-bold text-white text-lg">{inquiry.name}</h4>
                            <p className="text-sm text-primary">{inquiry.email}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">
                            {new Date(inquiry.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-muted-foreground leading-relaxed italic">
                          "{inquiry.projectBrief}"
                        </p>
                      </div>
                    ))}
                    {(!inquiries || (Array.isArray(inquiries) && inquiries.length === 0)) && (
                      <p className="text-center text-muted-foreground py-12">No messages yet.</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-1 bg-white/5 border-white/10 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white">Reach Out</CardTitle>
                  <CardDescription>Send a mass update to all your registered clients.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...reachOutForm}>
                    <form onSubmit={reachOutForm.handleSubmit((data) => reachOutMutation.mutate(data))} className="space-y-4">
                      <FormField
                        control={reachOutForm.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Subject</FormLabel>
                            <FormControl><Input placeholder="Latest Update..." {...field} className="bg-white/5 border-white/10 text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={reachOutForm.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-white">Message Content</FormLabel>
                            <FormControl><Textarea placeholder="Hi everyone..." {...field} className="bg-white/5 border-white/10 min-h-[200px] text-white" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" className="w-full" disabled={reachOutMutation.isPending}>
                        {reachOutMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
                        Send Blast
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2 bg-white/5 border-white/10 backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-white">Client Directory</CardTitle>
                  <CardDescription>Subscribed clients and past inquiries.</CardDescription>
                </CardHeader>
                <CardContent>
                  {subscribersLoading ? (
                    <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10 text-left">
                            <th className="pb-4 font-medium text-muted-foreground">Email</th>
                            <th className="pb-4 font-medium text-muted-foreground">Status</th>
                            <th className="pb-4 font-medium text-muted-foreground">Date Joined</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {Array.isArray(subscribers) && subscribers.map((sub: any) => (
                            <tr key={sub.id}>
                              <td className="py-4 text-white">{sub.email}</td>
                              <td className="py-4">
                                <span className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[10px] font-bold uppercase tracking-wider">
                                  {sub.status}
                                </span>
                              </td>
                              <td className="py-4 text-muted-foreground">
                                {new Date(sub.createdAt).toLocaleDateString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
