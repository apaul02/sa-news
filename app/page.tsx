import { GetNews } from "@/components/getNews";
import InteractiveMap from "@/components/InteractiveMap";
import { Button } from "@/components/ui/button";

export default function Home() {
  const sentimentDataForMap = [
    { state: 'Maharashtra', sentiment: 0.35 },
    { state: 'Delhi', sentiment: -0.4 },
    { state: 'Karnataka', sentiment: 0.1 },
    { state: 'Andaman and Nicobar', sentiment: 0.5},
    // ... data for other states
  ];
  return (
    <div>
      <h1>India News Sentiment Map</h1>
      <p>Hover or click on a state to see details.</p>
      <div style={{ border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
        <InteractiveMap sentimentData={sentimentDataForMap} />
      </div>
    </div>  
  );
}
