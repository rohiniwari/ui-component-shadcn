
import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";

const images = [
  "https://picsum.photos/300/300?random=1",
  "https://picsum.photos/300/300?random=2",
  "https://picsum.photos/300/300?random=3"
];

export default function ImageSlideshow() {
  const [i, setI] = useState(0);

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Image Slideshow</h2>
      <img src={images[i]} className="mx-auto rounded mb-4" />
      <div className="flex justify-between">
        <Button onClick={()=>setI((i+images.length-1)%images.length)}>Previous</Button>
        <Button onClick={()=>setI((i+1)%images.length)}>Next</Button>
      </div>
    </Card>
  );
}
