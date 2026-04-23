import 'vue'

declare module 'vue' {
  interface CSSProperties {
    [key: string]: string | number | undefined
  }
}

export {}
