import type { Metadata } from "next";
import SlideForm from "../SlideForm";

export const metadata: Metadata = { title: "New Slide" };

export default function NewSlidePage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-semibold text-neutral-900">New slide</h1>
      <div className="card p-6">
        <SlideForm />
      </div>
    </div>
  );
}
