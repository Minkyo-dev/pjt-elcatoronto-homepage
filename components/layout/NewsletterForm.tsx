'use client';

import {useTranslations} from 'next-intl';
import {useId} from 'react';
import {Button} from '@/components/ui/Button';
import {FormFeedback} from '@/components/ui/FormFeedback';
import {FormField} from '@/components/ui/FormField';
import {Input} from '@/components/ui/Input';
import {useDemoForm} from '@/lib/forms/useDemoForm';
import {cidAttrs} from '@/lib/utils/cid';
import {newsletterSchema} from '@/lib/validation/forms';

/** Footer newsletter: underlined email field + accent Subscribe (Figma GLB-04). */
export function NewsletterForm({cid}: {cid?: string}) {
  const t = useTranslations('Newsletter');
  const tErrors = useTranslations('Errors');
  const id = useId();
  const {formRef, ...form} = useDemoForm(newsletterSchema, {email: ''});

  return (
    <form ref={formRef} onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-3" {...cidAttrs(cid, 'NewsletterForm')}>
      <FormField
        id={`${id}-email`}
        label={t('label')}
        required
        hideLabel
        tone="dark"
        error={form.errors.email ? tErrors(form.errors.email) : undefined}
      >
        {(field) => (
          <div className="flex items-center gap-4">
            <Input
              {...field}
              variant="underline-dark"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={t('placeholder')}
              value={form.values.email}
              onChange={(event) => form.setValue('email', event.target.value)}
              onBlur={() => form.handleBlur('email')}
              className="min-w-0 flex-1"
            />
            <Button type="submit" variant="accent">
              {t('submit')}
            </Button>
          </div>
        )}
      </FormField>
      <FormFeedback status={form.status} tone="dark" demoMessage={t('demoNotice')} />
    </form>
  );
}
