import { useCallback, useRef, useState } from 'react'
import { extractResumeText } from '#/utils/pdf'

export const MAX_PDF_FILE_SIZE = 1024 * 1024

export type PdfExtractionState =
  | { status: 'idle'; error: string | null }
  | { status: 'extracting'; file: File }
  | { status: 'ready'; file: File; text: string }

const IDLE: PdfExtractionState = { status: 'idle', error: null }

function validatePdf(file: File): string | null {
  if (file.type !== 'application/pdf') return 'Only PDF files are supported.'
  if (file.size > MAX_PDF_FILE_SIZE) return 'File exceeds the 1 MB size limit.'
  return null
}

export function usePdfTextExtraction() {
  const [state, setState] = useState<PdfExtractionState>(IDLE)
  const latestFile = useRef<File | null>(null)

  const selectFile = useCallback(async (file: File | undefined) => {
    if (!file) return

    const validationError = validatePdf(file)
    if (validationError) {
      latestFile.current = null
      setState({ status: 'idle', error: validationError })
      return
    }

    latestFile.current = file
    setState({ status: 'extracting', file })

    try {
      const text = await extractResumeText(file)
      if (!text.trim())
        throw new Error('No readable text was found in this PDF.')
      if (latestFile.current !== file) return
      setState({ status: 'ready', file, text })
    } catch (error) {
      if (latestFile.current !== file) return
      latestFile.current = null
      setState({
        status: 'idle',
        error:
          error instanceof Error ? error.message : 'Unable to read this PDF.',
      })
    }
  }, [])

  const reset = useCallback(() => {
    latestFile.current = null
    setState(IDLE)
  }, [])

  return { state, selectFile, reset }
}
