import type { Metadata } from 'next'
import { PolicyDocument } from '@/components/legal/PolicyDocument'
import { refundPolicy } from '@/lib/legal/policies'

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: refundPolicy.summary,
}

export default function RefundPolicyPage() {
  return (
    <PolicyDocument
      document={refundPolicy}
      companions={[
        { label: 'Privacy Policy', href: '/legal/privacy-policy' },
        { label: 'Terms of Service', href: '/legal/terms-of-service' },
      ]}
    />
  )
}
