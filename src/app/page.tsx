import Link from "next/link";
import { Plus, Layout, Globe, Zap, Users, BarChart3, ArrowRight } from "lucide-react";

export default function Home() {
  const projects = [
    { id: '1', name: 'Personal Portfolio', status: 'Published', url: 'portfolio.omreknow.com', lastEditted: '2 hours ago' },
    { id: '2', name: 'Startup Landing Page', status: 'Draft', url: '-', lastEditted: 'Yesterday' },
  ];

  return (
    <div className="min-h-screen bg-studio-bg text-foreground p-8 md:p-12 lg:p-16">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <span className="font-bold text-white text-lg">O</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Omreknow</h1>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground mr-4">
              <Link href="#" className="hover:text-foreground transition-colors">Documentation</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Templates</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Billing</Link>
            </nav>
            <div className="w-10 h-10 rounded-full bg-muted border border-border flex items-center justify-center cursor-pointer hover:border-primary transition-all">
              <span className="text-xs font-bold">AS</span>
            </div>
          </div>
        </header>

        <main className="space-y-12">
          {/* Welcome Section */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-border">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold tracking-tight">Welcome back, Aspire</h2>
              <p className="text-muted-foreground text-lg">Manage your digital universe with the world's most intuitive builder.</p>
            </div>
            <Link 
              href="/builder/new"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-bold shadow-xl shadow-primary/25 hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
            >
              <Plus size={20} /> Create New Site
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Projects', value: '2', icon: Layout },
              { label: 'Live Sites', value: '1', icon: Globe },
              { label: 'Site Visits', value: '12.4k', icon: BarChart3 },
              { label: 'Avg Speed Score', value: '98', icon: Zap },
            ].map((stat, i) => (
              <div key={i} className="bg-sidebar-bg border border-border p-6 rounded-2xl space-y-4 hover:border-primary/50 transition-all group">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-all">
                  <stat.icon size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* My Projects */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2">My Projects <span className="px-2 py-0.5 bg-muted rounded text-[10px] uppercase">{projects.length}</span></h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <Link 
                  href={`/builder/${project.id}`} 
                  key={project.id} 
                  className="bg-sidebar-bg border border-border rounded-2xl overflow-hidden hover:border-primary hover:shadow-2xl hover:shadow-primary/5 transition-all group"
                >
                  <div className="h-48 bg-muted border-b border-border relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute inset-x-8 -bottom-12 bg-white rounded-t-xl h-40 shadow-2xl border border-border p-4 transform group-hover:translate-y-[-10px] transition-transform duration-500">
                       <div className="h-2 w-24 bg-muted rounded mb-3" />
                       <div className="h-2 w-full bg-muted/50 rounded mb-2" />
                       <div className="h-2 w-3/4 bg-muted/50 rounded" />
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{project.name}</h4>
                        <p className="text-sm text-muted-foreground underline decoration-primary/30">{project.url}</p>
                      </div>
                      <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter ${project.status === 'Published' ? 'bg-green-100 text-green-600' : 'bg-amber-100 text-amber-600'}`}>
                        {project.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-border mt-4">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">Edited {project.lastEditted}</span>
                      <ArrowRight size={16} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </Link>
              ))}
              
              <Link 
                href="/builder/new" 
                className="border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center p-12 hover:border-primary hover:bg-primary/5 transition-all group space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover:text-primary transition-colors">
                   <Plus size={24} />
                </div>
                <span className="font-bold text-muted-foreground group-hover:text-primary">Create New Site</span>
              </Link>
            </div>
          </div>
        </main>

        <footer className="mt-24 pt-12 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">© 2026 Omreknow. All rights reserved. Precision engineered for creators.</p>
        </footer>
      </div>
    </div>
  );
}
