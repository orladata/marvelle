import type { Metadata } from 'next'
import { PolicyDocument } from '@/components/legal/PolicyDocument'
import { privacyPolicy } from '@/lib/legal/policies'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: privacyPolicy.summary,
}

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocument
      document={privacyPolicy}
      companions={[
        { label: 'Refund Policy', href: '/legal/refund-policy' },
        { label: 'Terms of Service', href: '/legal/terms-of-service' },
      ]}
    />
  )
}
