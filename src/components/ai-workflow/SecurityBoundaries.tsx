import { ArrowUpRight, Lock } from 'lucide-react'
import { securityControls } from '@/data/ai-workflow/benchmarks'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

/** Repository-backed security controls, each shown with what it does not guarantee. */
function SecurityBoundaries() {
  return (
    <div className="mt-8 grid gap-6">
      <p className="m-0 text-base leading-[1.65] text-text-body">
        Instructions and permission files guide an assistant, but they are not absolute guarantees. I treat four layers
        separately: written instructions, tool or sandbox permissions, repository and release protections, and human
        oversight. Application security is separate again: validation, access checks, and safe network code protect the
        product’s users.
      </p>
      <ul className="m-0 grid list-none gap-4 p-0 min-[820px]:grid-cols-2">
        {securityControls.map((control) => (
          <li key={control.title} className="min-w-0">
            <Card className="flex h-full flex-col gap-4 border-foreground/15 bg-surface py-5 shadow-none">
              <CardHeader className="px-5">
                <CardTitle>
                  <h3 className="m-0 flex items-center gap-2.5 font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.02em]">
                    <span className="grid size-9 flex-none place-items-center rounded-lg bg-primary/10 text-primary">
                      <Lock size={17} aria-hidden="true" />
                    </span>
                    {control.title}
                  </h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-3 px-5">
                <p className="m-0 text-[15px] leading-[1.6] text-text-body">{control.evidence}</p>
                <Separator className="bg-foreground/10" />
                <p className="m-0 text-[14px] leading-[1.6] text-muted-foreground">
                  <span className="font-semibold text-foreground">What it does not guarantee:</span> {control.limit}
                </p>
              </CardContent>
              <CardFooter className="mt-auto px-5">
                <Button asChild variant="outline" size="sm" className="min-h-10 rounded-full">
                  <a href={control.href} target="_blank" rel="noreferrer">
                    View source <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only"> (opens GitHub in a new tab)</span>
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SecurityBoundaries
