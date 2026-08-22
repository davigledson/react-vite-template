import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Input, Textarea } from './Form'

const postFormSchema = z.object({
  title: z.string().min(3, 'O título precisa ter ao menos 3 caracteres.'),
  body: z.string().min(10, 'O conteúdo precisa ter ao menos 10 caracteres.'),
})

type PostFormData = z.infer<typeof postFormSchema>

interface PostFormProps {
  defaultValues?: Partial<PostFormData>
  submitLabel?: string
  onSubmit: (data: PostFormData) => void
}

export function PostForm({ defaultValues, submitLabel = 'Salvar', onSubmit }: PostFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PostFormData>({
    resolver: zodResolver(postFormSchema),
    defaultValues: { title: '', body: '', ...defaultValues },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-6 max-w-md space-y-4">
      <Input label="Título" error={errors.title?.message} {...register('title')} />
      <Textarea label="Conteúdo" rows={6} error={errors.body?.message} {...register('body')} />
      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        {isSubmitting ? 'Salvando...' : submitLabel}
      </button>
    </form>
  )
}
