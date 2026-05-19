"use client";

import React, { useEffect, useState } from "react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import {
  DndContext, closestCenter, KeyboardSensor, PointerSensor,
  useSensor, useSensors, DragEndEvent
} from "@dnd-kit/core";
import {
  SortableContext, sortableKeyboardCoordinates,
  verticalListSortingStrategy, useSortable
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

type QuestionType = "TEXT" | "MULTIPLE_CHOICE" | "RATING";

interface Question {
  id: string;
  title: string;
  type: QuestionType;
  required: boolean;
  condition?: string;
}

interface FormValues {
  questions: Question[];
}

const STORAGE_KEY = "questionnaire-draft";

export function QuestionnaireBuilder() {
  const [isMounted, setIsMounted] = useState(false);

  const { register, control, handleSubmit, watch, reset } = useForm<FormValues>({
    defaultValues: {
      questions: [
        { id: crypto.randomUUID(), title: "Digitalization Readiness", type: "TEXT", required: true },
      ],
    },
  });

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: "questions",
  });

  useEffect(() => {
    setIsMounted(true);
    try {
      const draft = localStorage.getItem(STORAGE_KEY);
      if (draft) {
        const parsed = JSON.parse(draft);
        if (parsed?.questions?.length) reset(parsed);
      }
    } catch (e) {
      console.error("Failed to parse draft", e);
    }
  }, [reset]);

  useEffect(() => {
    if (!isMounted) return;
    const subscription = watch((value) => {
      const handler = setTimeout(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      }, 1000);
      return () => clearTimeout(handler);
    });
    return () => subscription.unsubscribe();
  }, [watch, isMounted]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = fields.findIndex((f) => f.id === active.id);
      const newIndex = fields.findIndex((f) => f.id === over.id);
      move(oldIndex, newIndex);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="mx-auto flex min-h-screen w-full flex-col bg-slate-50/50 p-4 md:p-8">
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex items-center justify-between rounded-xl bg-white p-6 shadow-sm border border-slate-100">
          <h1 className="text-2xl font-bold text-slate-800">Questionnaire Builder</h1>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              onClick={() => append({ id: crypto.randomUUID(), title: "", type: "TEXT", required: false })}
              className="bg-white"
            >
              <Plus className="mr-2 h-4 w-4" /> Add Question
            </Button>
            <Button 
              onClick={handleSubmit((data) => {
                console.log("Saved Data:", data);
                alert("Draft Saved Successfully!");
              })}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Save Draft
            </Button>
          </div>
        </div>

        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {fields.map((field, index) => (
                <SortableQuestionItem
                  key={field.id}
                  id={field.id}
                  index={index}
                  register={register}
                  control={control}
                  remove={() => remove(index)}
                  questions={fields}
                />
              ))}
              {fields.length === 0 && (
                <div className="flex h-40 items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-white">
                  <p className="text-sm font-medium text-slate-500">No questions added. Click "Add Question" to start.</p>
                </div>
              )}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}

interface SortableQuestionItemProps {
  id: string;
  index: number;
  register: any;
  remove: () => void;
  control: any;
  questions: any[];
}

function SortableQuestionItem({ id, index, register, remove, control, questions }: SortableQuestionItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });
  
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
  };
  
  return (
    <div ref={setNodeRef} style={style}>
      <Card className={`relative bg-white transition-all ${isDragging ? 'shadow-lg ring-2 ring-blue-500 opacity-90' : 'shadow-sm hover:shadow-md border-slate-200'}`}>
        <CardContent className="p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div {...attributes} {...listeners} className="mt-2.5 cursor-grab active:cursor-grabbing text-slate-400 hover:text-slate-600">
              <GripVertical className="h-5 w-5" />
            </div>
            
            <div className="flex-1 space-y-5">
              <div className="flex flex-col sm:flex-row gap-4">
                <Input 
                  {...register(`questions.${index}.title` as const)} 
                  placeholder="Question Title..." 
                  className="flex-1 text-lg font-medium border-slate-200 shadow-none focus-visible:ring-1" 
                />
                <Controller 
                  name={`questions.${index}.type` as const} 
                  control={control} 
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full sm:w-48 bg-slate-50 border-slate-200">
                        <SelectValue placeholder="Question Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TEXT">Short Answer</SelectItem>
                        <SelectItem value="MULTIPLE_CHOICE">Multiple Choice</SelectItem>
                        <SelectItem value="RATING">Rating</SelectItem>
                      </SelectContent>
                    </Select>
                  )} 
                />
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-6 pt-3 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <Controller 
                    name={`questions.${index}.required` as const} 
                    control={control} 
                    render={({ field }) => (
                      <Switch 
                        checked={field.value} 
                        onCheckedChange={field.onChange} 
                        className="data-[state=checked]:bg-blue-600"
                      />
                    )} 
                  />
                  <Label className="text-sm font-medium text-slate-600">Required</Label>
                </div>

                {index > 0 && (
                  <div className="flex items-center gap-3 flex-1">
                    <Label className="text-sm font-medium text-slate-500 shrink-0">Visibility condition:</Label>
                    <Controller 
                      name={`questions.${index}.condition` as const} 
                      control={control} 
                      render={({ field }) => (
                        <Select onValueChange={field.onChange} value={field.value || "none"}>
                          <SelectTrigger className="w-full max-w-[250px] h-9 text-xs bg-slate-50 border-slate-200">
                            <SelectValue placeholder="Always show" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="none">Always show</SelectItem>
                            {questions.slice(0, index).map((q: any, i: number) => (
                              <SelectItem key={q.id} value={q.id}>Show if Q{i + 1} is answered</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )} 
                    />
                  </div>
                )}
              </div>
            </div>

            <Button variant="ghost" size="icon" className="text-red-500 hover:bg-red-50 hover:text-red-600 mt-1" onClick={remove}>
              <Trash2 className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
