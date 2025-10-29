// FIX: Import React to use the 'React.ReactNode' type.
import React from 'react';

export interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
}

export interface PainPoint {
  id: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface FaqItem {
    id: number;
    question: string;
    answer: string;
}
