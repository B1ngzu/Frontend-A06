'use client'

import Image from "next/image";
import InteractiveCard from "./InteractiveCard";
import { Rating } from "@mui/material";

interface CardProps {
  venueName: string;
  imgSrc: string;
  rating: number;
  onRatingChange: (rating: number) => void;
}

export default function Card({ venueName, imgSrc, rating, onRatingChange }: CardProps) {
  return (
    <InteractiveCard>
      <Image
        src={imgSrc}
        alt={venueName}
        width={288}
        height={200}
        className="object-cover w-full"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold text-blue-600">{venueName}</h3>
        <Rating
          id={venueName}
          name={venueName}
          data-testid={`${venueName} Rating`}
          value={rating}
          onChange={(_, newValue) => onRatingChange(newValue ?? 0)}
        />
      </div>
    </InteractiveCard>
  );
}
