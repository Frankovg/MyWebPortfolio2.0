'use client'

import { Controller, useFieldArray } from 'react-hook-form'

import ButtonMinimal from '@/components/primitives/button-minimal'
import FormFieldError from '@/components/primitives/form-field-error'
import RequiredInputLabel from '@/components/primitives/required-input-label'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PlusIcon } from '@/icons/lucide'
import { useProjectFormStore } from '@/stores/use-project-form-store'

import { ProjectFormRolesViewer } from './project-form-roles-viewer'

export function RolesSection() {
  const { control, watch, errors } = useProjectFormStore()

  const {
    fields: rolesFields,
    append: rolesAppend,
    remove: rolesRemove,
  } = useFieldArray({
    rules: { minLength: 1, required: 'Please add at least 1 role.' },
    name: 'roles',
    control: control ?? undefined,
  })

  if (!control || !watch) return null

  return (
    <section className='px-6 pt-4 pb-8 w-full space-y-6 border border-darkPrimary'>
      <h2 className='text-xl font-bold'>Roles</h2>
      <ul className='w-full space-y-12 lg:space-y-6'>
        {rolesFields.map((field, index) => (
          <li key={field.id} className='flex flex-col lg:flex-row gap-4 lg:gap-2 items-end w-full'>
            <div className='relative w-full flex flex-col gap-2'>
              <Controller
                name={`roles.${index}.label`}
                control={control}
                render={({ field }) => (
                  <>
                    <RequiredInputLabel htmlFor={`role-label-${index}`} label='Name' />
                    <Input
                      id={`role-label-${index}`}
                      {...field}
                      aria-invalid={!!errors.roles?.[index]?.label}
                      aria-describedby={
                        errors.roles?.[index]?.label ? `roles-${index}-label-error` : undefined
                      }
                    />
                    <FormFieldError
                      id={`roles-${index}-label-error`}
                      message={errors.roles?.[index]?.label?.message}
                      className='absolute -bottom-4 text-secondary text-xs'
                    />
                  </>
                )}
              />
            </div>

            <div className='relative w-full flex flex-col gap-2'>
              <Controller
                name={`roles.${index}.value`}
                control={control}
                render={({ field }) => (
                  <>
                    <RequiredInputLabel htmlFor={`role-value-${index}`} label='Value' />
                    <Input
                      id={`role-value-${index}`}
                      {...field}
                      aria-invalid={!!errors.roles?.[index]?.value}
                      aria-describedby={
                        errors.roles?.[index]?.value ? `roles-${index}-value-error` : undefined
                      }
                    />
                    <FormFieldError
                      id={`roles-${index}-value-error`}
                      message={errors.roles?.[index]?.value?.message}
                      className='absolute -bottom-4 text-secondary text-xs'
                    />
                  </>
                )}
              />
            </div>

            <div className='relative w-full flex flex-col gap-2 max-w-18'>
              <Controller
                name={`roles.${index}.percentage`}
                control={control}
                rules={{ min: 1, max: 100 }}
                render={({ field }) => (
                  <>
                    <Label htmlFor={`role-percentage-${index}`}>%</Label>
                    <Input
                      id={`role-percentage-${index}`}
                      type='number'
                      min={1}
                      max={100}
                      {...field}
                      value={field.value ?? 0}
                      aria-invalid={!!errors.roles?.[index]?.percentage}
                      aria-describedby={
                        errors.roles?.[index]?.percentage
                          ? `roles-${index}-percentage-error`
                          : undefined
                      }
                      onKeyDown={(e) => {
                        if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                          e.preventDefault()
                        }
                      }}
                      onChange={(e) => {
                        let value = parseInt(e.target.value)
                        if (isNaN(value)) value = 0
                        if (value > 100) value = 100
                        field.onChange(value)
                      }}
                      onClick={(e) => (e.target as HTMLInputElement).select()}
                    />
                    <FormFieldError
                      id={`roles-${index}-percentage-error`}
                      message={errors.roles?.[index]?.percentage?.message}
                      className='absolute -bottom-4 text-secondary text-xs'
                    />
                  </>
                )}
              />
            </div>
            <ButtonMinimal
              className='w-full lg:w-auto h-full'
              title='Delete'
              onClick={() => rolesRemove(index)}
            />
          </li>
        ))}
      </ul>
      <p className='text-secondary text-xs'>{errors.roles?.root?.message}</p>

      <div className='w-full flex justify-center items-center'>
        <ButtonMinimal
          title={<PlusIcon className='size-4' />}
          className='size-10 max-lg:my-6'
          onClick={() =>
            rolesAppend({
              label: '',
              value: '',
              percentage: 50,
            })
          }
        />
      </div>

      <div className='flex flex-wrap gap-4'>
        {watch('roles')?.map((role, index) => (
          <ProjectFormRolesViewer
            key={rolesFields[index]?.id ?? `${role.value}-${index}`}
            role={role.value}
            label={role.label}
            remove={() => rolesRemove(index)}
          />
        ))}
      </div>
    </section>
  )
}
