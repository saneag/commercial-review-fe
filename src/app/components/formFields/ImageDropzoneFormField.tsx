import { DragEvent, useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { Camera, Trash } from 'lucide-react';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/app/components/ui/avatar';
import { Button } from '@/app/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/app/components/ui/form';

interface ImageDropzoneFormFieldProps {
  label: string;
  displayLabel?: string;
  ariaLabel?: string;
  isDisabled?: boolean;
}

export default function ImageDropzoneFormField({
  label,
  displayLabel,
  ariaLabel = 'Change picture',
  isDisabled,
}: ImageDropzoneFormFieldProps) {
  const form = useFormContext();
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState('');

  const value = form.watch(label);

  useEffect(() => {
    if (value instanceof File) {
      const url = URL.createObjectURL(value);
      setPreview(url);

      return () => URL.revokeObjectURL(url);
    }

    setPreview(typeof value === 'string' ? value : '');
  }, [value]);

  const selectFile = (file: File | undefined, onChange: (v: File) => void) => {
    if (file) onChange(file);
  };

  const handleDrop = (
    event: DragEvent<HTMLDivElement>,
    onChange: (v: File) => void
  ) => {
    event.preventDefault();
    setIsDragging(false);
    if (isDisabled) return;
    selectFile(event.dataTransfer.files?.[0], onChange);
  };

  return (
    <FormField
      control={form.control}
      name={label}
      render={({ field: { onChange } }) => (
        <FormItem className='flex flex-col items-center'>
          {displayLabel && (
            <FormLabel className='self-start text-lg text-gray-500'>
              {displayLabel}
            </FormLabel>
          )}
          <FormControl>
            <div
              role='button'
              tabIndex={isDisabled ? -1 : 0}
              aria-label={ariaLabel}
              className={`group relative size-40 rounded-full outline-none ring-offset-2 transition focus-visible:ring-2 ${
                isDisabled ? '' : 'cursor-pointer'
              } ${isDragging ? 'scale-105 ring-4 ring-[#1db354]' : ''}`}
              onClick={() => !isDisabled && inputRef.current?.click()}
              onKeyDown={(e) => {
                if (!isDisabled && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  inputRef.current?.click();
                }
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (!isDisabled) setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => handleDrop(e, onChange)}
            >
              <Avatar className='size-40'>
                <AvatarImage
                  src={preview || undefined}
                  className='object-cover'
                />
                <AvatarFallback className='bg-gray-200 text-gray-500'>
                  <Camera size={40} />
                </AvatarFallback>
              </Avatar>
              {!isDisabled && (
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-full bg-black/50 text-center text-xs text-white transition ${
                    isDragging
                      ? 'opacity-100'
                      : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  }`}
                >
                  <Camera size={24} />
                  <span className='px-4'>
                    {isDragging ? 'Drop to upload' : 'Click or drop an image'}
                  </span>
                </div>
              )}
              {!isDisabled && preview && (
                <Button
                  className='absolute right-1 top-1 size-fit p-1.5'
                  type='button'
                  variant='destructive'
                  size='icon'
                  aria-label='Remove picture'
                  onClick={(e) => {
                    e.stopPropagation();
                    form.setValue(label, '', { shouldValidate: true });
                  }}
                >
                  <Trash size={16} />
                </Button>
              )}
              <input
                ref={inputRef}
                type='file'
                accept='image/jpeg,image/png,image/webp'
                className='hidden'
                disabled={isDisabled}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => {
                  selectFile(e.target.files?.[0], onChange);
                  e.target.value = '';
                }}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
