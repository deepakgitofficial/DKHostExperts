import React from 'react';
import ReviewCard from "../components/ReviewCard";
import { reviews, hostingProviders } from "../data/mockData";
import { Star } from "lucide-react";

export default function Reviews() {
  return (
    <div className="bg-slate-50 min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-6 mb-16">
        <div className="max-w-3xl text-center mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-semibold mb-6">
            <Star size={16} /> Honest Expert Reviews
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">In-Depth Hosting Reviews</h1>
          <p className="text-lg text-slate-600">
            We buy the plans, test the speed, interact with customer support, and track uptime before writing our reviews. Here is the unvarnished truth.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-12">
          {reviews.map((review, i) => {
            const provider = hostingProviders.find(p => p.id === review.providerId);
            return (
              <ReviewCard key={i} review={review} provider={provider} />
            );
          })}
        </div>
      </div>
    </div>
  );
}
