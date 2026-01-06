
import React, { useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";

export default function TodoApp() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);

  return (
    <Card>
      <h2 className="text-xl font-bold mb-4">Todo List</h2>
      <div className="flex gap-2 mb-4">
        <Input value={text} onChange={e=>setText(e.target.value)} placeholder="Add todo" />
        <Button onClick={()=>{ if(text) setTodos([...todos,{text,done:false}]); setText(""); }}>Add</Button>
      </div>
      <ul className="space-y-2">
        {todos.map((t,i)=>(
          <li key={i} className="flex items-center gap-2">
            <Checkbox checked={t.done} onChange={()=>setTodos(todos.map((x,idx)=>idx===i?{...x,done:!x.done}:x))} />
            <span className={t.done?"line-through":""}>{t.text}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
