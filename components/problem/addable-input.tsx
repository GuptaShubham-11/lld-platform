'use client';

import { useState } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { EnteringGeoFenceIcon, X } from '@hugeicons/core-free-icons';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';

interface AddableInputProps {
  field: {
    value: string[] | undefined;
  };
  fieldState: {
    invalid: boolean;
    error?: { message?: string };
  };
  onAdd: (value: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
  label: string;
}

export function AddableInput({
  field,
  fieldState,
  onAdd,
  onRemove,
  placeholder,
  label: labelProp,
}: AddableInputProps) {
  const [pending, setPending] = useState('');

  const buttonVariant = labelProp === 'Requirements' ? 'secondary' : 'ghost';
  const tooltipText = labelProp === 'Requirements' ? 'Add a requirement' : 'Add a question';

  const values = field.value ?? [];

  const addPending = () => {
    const trimmed = pending.trim();
    if (trimmed && !values.includes(trimmed)) {
      onAdd(trimmed);
      setPending('');
    }
  };

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={labelProp.toLowerCase()}>{labelProp}</FieldLabel>
      <div className="relative flex items-center gap-2">
        <Input
          type="text"
          id={labelProp.toLowerCase()}
          placeholder={placeholder}
          value={pending}
          onChange={(e) => setPending(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addPending();
            }
          }}
        />
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                type="button"
                size={'icon-sm'}
                variant={buttonVariant}
                className="absolute right-0.5 top-0.5 cursor-pointer"
                onClick={addPending}
              >
                <HugeiconsIcon icon={EnteringGeoFenceIcon} />
              </Button>
            }
          />
          <TooltipContent>{tooltipText}</TooltipContent>
        </Tooltip>
      </div>
      {fieldState.invalid && <FieldError errors={[fieldState?.error]} />}
      {values.length > 0 && (
        <div className="flex flex-wrap gap-1 my-2">
          {values.map((value, index) => (
            <span
              key={index}
              className="inline-flex items-center rounded-md bg-muted px-2.5 py-0.5 text-xs/roundel font-medium text-muted-foreground transition-colors hover:bg-muted/80"
            >
              {value}
              <Button
                variant={'destructive'}
                onClick={() => onRemove(index)}
                className=" ml-1"
                size={'icon-xs'}
                title="Remove"
              >
                <HugeiconsIcon icon={X} size={14} strokeWidth={2} />
              </Button>
            </span>
          ))}
        </div>
      )}
    </Field>
  );
}
