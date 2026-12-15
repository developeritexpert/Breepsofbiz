import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/demos/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/demos/$id"!</div>
}
