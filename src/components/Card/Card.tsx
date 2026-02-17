import { Card as TCard } from 'tamagui'
import { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export const Card = ({ children }: Props) => {
  return <TCard padding="$4">{children}</TCard>
}
