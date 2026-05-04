import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmDialog } from './ConfirmDialog'

describe('ConfirmDialog', () => {
  it('renders title and description when open', () => {
    render(
      <ConfirmDialog
        open={true}
        onOpenChange={() => {}}
        title="确认删除"
        description="此操作不可撤销"
        onConfirm={() => {}}
      />
    )
    expect(screen.getByText('确认删除')).toBeInTheDocument()
    expect(screen.getByText('此操作不可撤销')).toBeInTheDocument()
  })

  it('calls onConfirm when confirm button clicked', async () => {
    const onConfirm = vi.fn()
    const user = userEvent.setup()

    render(
      <ConfirmDialog
        open={true}
        onOpenChange={() => {}}
        title="确认删除"
        description="确定吗？"
        onConfirm={onConfirm}
      />
    )

    await user.click(screen.getByRole('button', { name: '确认' }))
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it('calls onOpenChange when cancel clicked', async () => {
    const onOpenChange = vi.fn()
    const user = userEvent.setup()

    render(
      <ConfirmDialog
        open={true}
        onOpenChange={onOpenChange}
        title="确认删除"
        description="确定吗？"
        onConfirm={() => {}}
      />
    )

    await user.click(screen.getByRole('button', { name: '取消' }))
    expect(onOpenChange).toHaveBeenCalled()
  })
})
