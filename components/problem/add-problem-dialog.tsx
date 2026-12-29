'use client';

import { useForm, useWatch } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { zodResolver } from '@hookform/resolvers/zod';

import { PuzzleIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { AddableInput } from './addable-input';
import { cn } from '@/lib/utils';

import { addProblemSchema, type AddProblemSchema } from '@/lib/validations/problem';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { toast } from '@/components/ui/toast';

import { axiosInstance } from '@/lib/axios-instance';
import { Textarea } from '../ui/textarea';

export function AddProblemDialog() {
  const queryClient = useQueryClient();

  const form = useForm<AddProblemSchema>({
    resolver: zodResolver(addProblemSchema),
    defaultValues: {
      title: '',
      description: '',
      difficulty: 'easy',
      requirements: [],
      questions: [],
      solutionArticleLink: '',
      explainationVideoLink: '',
    },
  });

  const { handleSubmit, control, setValue } = form;
  const difficulty = useWatch({
    control,
    name: 'difficulty',
  }) as 'easy' | 'medium' | 'hard';

  const mutation = useMutation({
    mutationFn: async (data: AddProblemSchema) => {
      const res = await axiosInstance.post('/api/problems/add', data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['problems'] });
      toast.add({ title: 'Problem Added.', type: 'success' });
      form.reset();
    },
    onError: (err: unknown) => {
      toast.add({
        title: 'Error',
        description: err instanceof Error ? err.message : 'Failed to add problem',
        type: 'error',
      });
    },
  });

  const onSubmit = handleSubmit(async (data: AddProblemSchema) => {
    await mutation.mutateAsync(data);
  });

  return (
    <Dialog defaultOpen={false}>
      <DialogTrigger
        render={
          <Button className=" bg-foreground hover:bg-foreground/80">
            <HugeiconsIcon icon={PuzzleIcon} size={16} className="fill-secondary" />
            Add Problem
          </Button>
        }
      />

      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader className="flex flex-col">
          <DialogTitle className={'text-xl'}>Add Problem</DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Add new real-world system design problems, master design patterns, and get instant
            feedback from your AI design assistant.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit}>
          <div className="-mx-4 no-scrollbar max-h-[30vh] overflow-y-auto  px-4 space-y-2 pb-2">
            <div className="flex items-center gap-2">
              <Controller
                name="title"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="problem-title">Title*</FieldLabel>
                    <Input
                      {...field}
                      id="problem-title"
                      placeholder="e.g. Design a parking lot system"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Field className="flex-1">
                <FieldLabel>Difficulty</FieldLabel>
                <div className="flex gap-2">
                  {(['easy', 'medium', 'hard'] as const).map((value) => (
                    <DifficultyOption
                      key={value}
                      value={value}
                      selected={difficulty === value}
                      setValue={(value) => setValue('difficulty', value)}
                    />
                  ))}
                </div>
              </Field>
            </div>

            <Controller
              name="description"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="problem-description">Description*</FieldLabel>
                  <Textarea
                    {...field}
                    id="problem-description"
                    placeholder="Describe the problem you are solving..."
                  />
                  {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
              )}
            />

            <div className="flex items-center gap-2">
              <Controller
                name="solutionArticleLink"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="problem-solution-link">Solution article link</FieldLabel>
                    <Input
                      type="url"
                      id="problem-solution-link"
                      {...field}
                      placeholder="https://example.com/article"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="explainationVideoLink"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="problem-video-link">Explanation video link</FieldLabel>
                    <Input
                      type="url"
                      id="problem-video-link"
                      {...field}
                      placeholder="https://example.com/video"
                    />
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </div>

            <div className="flex items-center gap-2">
              <Controller
                name="requirements"
                control={control}
                render={({ field, fieldState }) => (
                  <AddableInput
                    field={field}
                    fieldState={fieldState}
                    onAdd={(val) => setValue('requirements', [...(field.value ?? []), val])}
                    onRemove={(idx) =>
                      setValue(
                        'requirements',
                        (field.value ?? []).filter((_v, i) => i !== idx)
                      )
                    }
                    placeholder="integrity"
                    label="Requirements"
                  />
                )}
              />

              <Controller
                name="questions"
                control={control}
                render={({ field, fieldState }) => (
                  <AddableInput
                    field={field}
                    fieldState={fieldState}
                    onAdd={(val) => setValue('questions', [...(field.value ?? []), val])}
                    onRemove={(idx) =>
                      setValue(
                        'questions',
                        (field.value ?? []).filter((_v, i) => i !== idx)
                      )
                    }
                    placeholder="did you solve fallback?"
                    label="Questions"
                  />
                )}
              />
            </div>
          </div>

          <DialogFooter className="mt-4">
            <Button
              type="submit"
              disabled={mutation.isPending}
              className={'bg-foreground hover:bg-foreground/80'}
            >
              {mutation.isPending ? (
                <>
                  <Spinner />
                  Saving
                </>
              ) : (
                'Add problem'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type DifficultyLevel = 'easy' | 'medium' | 'hard';

const DifficultyOption = ({
  value,
  selected,
  setValue,
}: {
  value: DifficultyLevel;
  selected: boolean;
  setValue: (value: DifficultyLevel) => void;
}) => {
  return (
    <Button
      type="button"
      variant={selected ? 'default' : 'outline'}
      size="icon-sm"
      onClick={() => setValue(value)}
      className={cn(
        'flex flex-col items-center gap-1 px-2 py-1 rounded-md text-xs/relaxed transition-colors',
        selected && 'bg-accent hover:bg-accent text-foreground'
      )}
    >
      {value.charAt(0).toUpperCase()}
    </Button>
  );
};
