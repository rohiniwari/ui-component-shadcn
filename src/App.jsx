
import React from "react";
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoApp from "./components/TodoApp";

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-6 space-y-10">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoApp />
    </div>
  );
}
