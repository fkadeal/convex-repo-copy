import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RedditCallback from "./pages/RedditCallback";
import TwitterCallback from "./pages/TwitterCallback";
import { SignedIn, SignedOut, SignInButton, SignUpButton } from "@clerk/clerk-react";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/reddit-callback" element={<RedditCallback />} />
          <Route path="/twitter-callback" element={<TwitterCallback />} />
          <Route path="/" element={
            <div>
              <SignedIn>
                <Index />
              </SignedIn>
              <SignedOut>
                <div className="flex flex-col items-center justify-center min-h-[calc(100vh-100px)]">
                  <h1 className="text-3xl font-bold mb-4">Please sign in to view the dashboard.</h1>
                  <div className="flex space-x-4">
                    <SignInButton mode="modal">
                      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Sign In
                      </button>
                    </SignInButton>
                    <SignUpButton mode="modal">
                      <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                        Sign Up
                      </button>
                    </SignUpButton>
                  </div>
                </div>
              </SignedOut>
            </div>
          } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
