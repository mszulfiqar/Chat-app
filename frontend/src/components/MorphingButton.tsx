"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

interface SubmitButtonProps {
  defaultText?: string
  loadingText?: string
}

export function SubmitButton({
  defaultText = "Create an account",
  loadingText = "Submitting...",
}: SubmitButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = () => {
    setIsLoading(true)
    // Fake API delay
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  return (
    <Button
      className="w-full py-6 mt-4"
      onClick={handleClick}
      disabled={isLoading}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          {loadingText}
        </div>
      ) : (
        defaultText
      )}
    </Button>
  )
}
