import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background">
      <div className="animate-fade-in">
        <img 
          src={logo} 
          alt="Microbial Innovations" 
          className="h-24 w-auto animate-pulse"
        />
      </div>
    </div>
  );
};

export default Preloader;
