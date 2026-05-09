import Sidebar from "./components/Sidebar";
import HeroSection from "./components/HeroSection";
import Profile from "./components/Profile"



export default function Home() {
  return (
    <main className="flex min-h-screen bg-black text-white">    
      <Sidebar />
      <div className="relative flex flex-1 flex-col bg-black">

        <div className="absolute right-8 top-6 z-20">
          <Profile />
        </div>
        
        <div className="flex flex-1 items-center justify-center px-6">
          <HeroSection />
        </div>
      </div>
    </main>
  );
}