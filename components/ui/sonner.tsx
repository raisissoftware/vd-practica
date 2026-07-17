"use client"

import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-white group-[.toaster]:text-[#3B352F] group-[.toaster]:border-[#F1E8DA] group-[.toaster]:shadow-warm-md",
          description: "group-[.toast]:text-[#6C665F]",
          actionButton:
            "group-[.toast]:bg-gradient-to-r group-[.toast]:from-[#F7B44A] group-[.toast]:to-[#F6D85A] group-[.toast]:text-[#3B352F] group-[.toast]:font-bold",
          cancelButton:
            "group-[.toast]:bg-[#FFF3D6] group-[.toast]:text-[#C47D20]",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
