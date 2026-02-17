import { Button as TButton } from 'tamagui'
import { ComponentProps } from 'react'

type Props = ComponentProps<typeof TButton>

export const Button = (props: Props) => {
  return <TButton {...props} />
}
