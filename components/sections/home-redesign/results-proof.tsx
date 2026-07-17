"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquarePlus, Quote, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Review = {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
};

export function ResultsAndProof() {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reviews, setReviews] = useState<Review[]>([]);

  // Load reviews from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("site_reviews");
    if (saved) {
      setReviews(JSON.parse(saved));
    }
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error("Te rugăm să acorzi o notă de la 1 la 5 stele.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const text = formData.get("review") as string;

    setIsSubmitting(true);
    
    // Simulate slight delay
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now().toString(),
        name,
        text,
        rating,
        date: new Date().toLocaleDateString('ro-RO')
      };

      const updatedReviews = [newReview, ...reviews];
      setReviews(updatedReviews);
      localStorage.setItem("site_reviews", JSON.stringify(updatedReviews));

      setIsSubmitting(false);
      setIsOpen(false);
      setRating(0);
      toast.success("Recenzia a fost publicată cu succes!");
    }, 600);
  };

  return (
    <section className="py-24 bg-[#FFF9F1] border-t border-[#F1E8DA]">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        
        {/* Header section with inline button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-none bg-[#FFF3D6] border border-[#F7B44A]/30 px-3 py-1 text-xs font-bold text-[#C47D20] uppercase tracking-wider mb-4">
              Recenzii Reale
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-[#3B352F]">
              Ce spun clienții despre noi
            </h2>
            <p className="text-[#6C665F] text-base">
              Părerea ta contează. Lasă-ne un feedback sincer despre colaborarea noastră.
            </p>
          </div>

          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 px-6 rounded-full bg-[#3B352F] hover:bg-black text-white font-bold transition-all shrink-0 shadow-sm flex items-center gap-2">
                <MessageSquarePlus className="w-4 h-4" />
                Adaugă Recenzie
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] rounded-3xl border-[#F1E8DA] bg-white">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-[#3B352F]">Lasă-ne un review</DialogTitle>
                <DialogDescription className="text-[#6C665F]">
                  Spune-ne cum a fost experiența ta cu serviciile noastre.
                </DialogDescription>
              </DialogHeader>
              
              <form onSubmit={handleSubmit} className="space-y-5 mt-2">
                <div className="flex flex-col items-center justify-center space-y-1 py-2">
                  <Label className="text-sm font-bold text-[#3B352F]">Nota ta</Label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="p-1 transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star
                          className={`h-7 w-7 transition-colors ${
                            star <= (hoverRating || rating)
                              ? "fill-[#F7B44A] text-[#F7B44A]"
                              : "fill-transparent text-[#D9D1C7]"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-bold text-[#3B352F]">Numele tău</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Ex: Ion Popescu"
                      required
                      className="border-[#F1E8DA] focus-visible:ring-[#F7B44A] h-10"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="review" className="text-sm font-bold text-[#3B352F]">Recenzia ta</Label>
                    <Textarea
                      id="review"
                      name="review"
                      placeholder="Ce ți-a plăcut cel mai mult la serviciile noastre?"
                      required
                      className="min-h-[100px] border-[#F1E8DA] focus-visible:ring-[#F7B44A] resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto h-10 px-6 rounded-full bg-[#7FA34A] hover:bg-[#688a38] text-white font-bold transition-all"
                  >
                    {isSubmitting ? "Se publică..." : "Publică Recenzia"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Reviews Grid */}
        {reviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-[#D9D1C7] rounded-3xl bg-white/50 text-center">
            <MessageSquarePlus className="h-10 w-10 text-[#D9D1C7] mb-3" />
            <p className="text-[#6C665F] font-medium">Nu există nicio recenzie încă.</p>
            <p className="text-sm text-[#9E9287]">Fii primul care ne lasă un feedback!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((rev, idx) => (
              <motion.div
                key={rev.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative flex flex-col p-6 rounded-2xl bg-white border border-[#F1E8DA] shadow-warm-sm"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < rev.rating ? "fill-[#F7B44A] text-[#F7B44A]" : "fill-transparent text-[#D9D1C7]"}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#9E9287] font-medium">{rev.date}</span>
                </div>
                
                <p className="text-[#3B352F]/80 leading-relaxed mb-6 flex-1 text-sm italic">
                  &ldquo;{rev.text}&rdquo;
                </p>
                
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#F1E8DA]">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF9F1] border border-[#F1E8DA] text-[#F7B44A]">
                    <UserRound className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-bold text-[#3B352F]">{rev.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
