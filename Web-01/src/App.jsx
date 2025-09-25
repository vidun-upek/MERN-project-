import { useState, useEffect } from "react";
import Background from "./Components/Background/Background";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";

const App = () => {

  let heroData = [
    {text1:"Drive into",text2:"What You Love"},
    {text1:"Indulge",text2:"Your Passion"},
    {text1:"Give in to",text2:"your passions"},
  ]
  
  const [heroCount,setHeroCount] = useState(2);
  const [playStatus,setPlayStatus] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroCount((count) => (count === 2 ? 0 : count + 1));
    }, 3000);

    return () => clearInterval(interval); // Clean up the interval when the component is unmounted
  }, []);

  return (
    <div>
        <Background playStatus ={playStatus} heroCount={heroCount}/>
        <Navbar/>
        <Hero
          setPlayStatus={setPlayStatus}
          heroData={heroData[heroCount]}
          heroCount={heroCount}
          setHeroCount={setHeroCount}
          playStatus={playStatus}
        />
    </div>
  )
}

export default App
