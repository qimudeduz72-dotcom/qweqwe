import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
  rating: number;
}

const TestimonialCard = ({ name, text, rating }: TestimonialCardProps) => (
  <Card className="border-0 shadow-md">
    <CardContent className="p-6">
      <div className="mb-3 flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-accent text-accent" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">"{text}"</p>
      <p className="mt-4 text-sm font-semibold text-foreground">{name}</p>
    </CardContent>
  </Card>
);

export default TestimonialCard;
