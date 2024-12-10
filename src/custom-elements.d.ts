declare namespace JSX {
  interface IntrinsicElements {
    'messagebird-chat': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      'project-id': string
      'workspace-id': string
    }
  }
}
