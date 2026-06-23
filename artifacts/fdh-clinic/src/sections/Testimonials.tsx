import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  {
    name: "Sita Sharma",
    text: "The care I received at FDH Clinic was exceptional. The doctors actually took the time to listen to my concerns. The facility is spotless and feels very premium.",
    rating: 5
  },
  {
    name: "Rajesh Shrestha",
    text: "Professional, punctual, and highly knowledgeable. Best private clinic experience in Kathmandu by far. Highly recommend Dr. Kurt.",
    rating: 5
  },
  {
    name: "Anita Gurung",
    text: "I was very anxious about my symptoms, but the staff here made me feel completely at ease. The diagnosis was quick and the treatment plan worked perfectly.",
    rating: 5
  },
  {
    name: "Binod Maharjan",
    text: "Clean environment, modern equipment, and a very systematic approach to patient care. You don't feel rushed here.",
    rating: 5
  },
  {
    name: "Priya Thapa",
    text: "My whole family comes to FDH Clinic now. We trust their medical advice completely. The booking process is very smooth too.",
    rating: 5
  }
];

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    
    emblaApi.on("select", onSelect);
    
    // Auto scroll
    const intervalId = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);
    
    return () => {
      emblaApi.off("select", onSelect);
      clearInterval(intervalId);
    };
  }, [emblaRef, emblaApi]);

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6">
              Patient Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              What Our Patients Say
            </h2>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary/5 hover:text-primary" onClick={scrollPrev}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full border-border/50 hover:bg-primary/5 hover:text-primary" onClick={scrollNext}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4"
              >
                <div className="h-full bg-card border border-border p-8 rounded-[2rem] shadow-sm relative group hover:shadow-md transition-all">
                  <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 rotate-180" />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  
                  <p className="text-lg text-foreground mb-8 leading-relaxed font-medium">
                    "{testimonial.text}"
                  </p>
                  
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-card-foreground">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">Patient</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Dots */}
        <div className="flex justify-center gap-2 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === selectedIndex ? "w-8 bg-primary" : "w-2 bg-border hover:bg-primary/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
