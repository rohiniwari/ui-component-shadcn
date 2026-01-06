
import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

export default function FeedbackForm() {
  const [form, setForm] = useState({ name: "", email: "", feedback: "" });
  const [data, setData] = useState(null);

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Feedback Form</h2>
      <div className="space-y-3">
        <Input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <Input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <Textarea placeholder="Feedback" value={form.feedback} onChange={e=>setForm({...form,feedback:e.target.value})} />
        <Button onClick={()=>{setData(form);setForm({name:'',email:'',feedback:''})}}>Submit</Button>
      </div>

      {data && (
        <div className="mt-4 text-sm">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Email:</b> {data.email}</p>
          <p><b>Feedback:</b> {data.feedback}</p>
        </div>
      )}
    </Card>
  );
}
