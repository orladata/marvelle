import type { Metadata } from 'next'
import { PolicyDocument } from '@/components/legal/PolicyDocument'
import { termsOfService } from '@/lib/legal/policies'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: termsOfService.summary,
}

export default function TermsOfServicePage() {
  return (
    <PolicyDocument
      document={termsOfService}
      companions={[
        { label: 'Refund Policy', href: '/legal/refund-policy' },
        { label: 'Privacy Policy', href: '/legal/privacy-policy' },
      ]}
    />
  )
}
