'use client'

import { Controller } from 'react-hook-form'

import { MultiSelect } from '@/components/multi-select'
import FormFieldError from '@/components/primitives/form-field-error'
import RequiredInputLabel from '@/components/primitives/required-input-label'
import { DEFAULT_TECH_STACK } from '@/lib/constants'
import { useProjectFormStore } from '@/stores/use-project-form-store'

export function TechStackSection() {
  const { control, errors } = useProjectFormStore()

  if (!control) return null

  return (
    <section className='px-6 pt-4 pb-8 w-full space-y-6 border border-darkPrimary'>
      <h2 className='text-xl font-bold'>Tech Stack</h2>
      <div className='relative flex flex-col gap-2'>
        <RequiredInputLabel htmlFor='techStack' label='Select Technologies' />
        <Controller
          control={control}
          name='techStack'
          render={({ field }) => (
            <MultiSelect
              options={DEFAULT_TECH_STACK}
              onValueChange={(values) => {
                const techStackValues = values?.map((value) => ({ value })) || []
                field.onChange(techStackValues)
              }}
              placeholder='>'
              maxCount={10}
              value={field.value?.map((item) => item.value)}
              defaultValue={field.value?.map((item) => item.value)}
            />
          )}
        />
        <FormFieldError
          id='techStack-error'
          message={errors.techStack?.message ?? errors.techStack?.[0]?.value?.message}
          className='absolute -bottom-4 text-secondary text-xs'
        />
      </div>
    </section>
  )
}
