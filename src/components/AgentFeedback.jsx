import { useId, useRef, useState } from 'react'
import {
  Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle,
  Field, Input, Textarea, Tooltip,
} from '@fluentui/react-components'
import {
  ThumbDislike20Filled, ThumbDislike20Regular, ThumbLike20Filled, ThumbLike20Regular,
} from '@fluentui/react-icons'
import { CheckCircle, Close, IconButton } from './common'
import './AgentFeedback.css'

const choices = [
  { value: 'up', label: 'Like', Outline: ThumbLike20Regular, Filled: ThumbLike20Filled },
  { value: 'down', label: 'Dislike', Outline: ThumbDislike20Regular, Filled: ThumbDislike20Filled },
]

function FeedbackDialog({ recipient, record, onDismiss, onSend }) {
  const descriptionId = useId()
  const [comment, setComment] = useState(record.comment || '')
  const [email, setEmail] = useState(record.email || '')
  const hasDetails = Boolean(comment.trim() || email.trim())

  function submit(event) {
    event.preventDefault()
    if (hasDetails) onSend({ comment: comment.trim() ? comment : undefined, email: email.trim() || undefined })
  }

  return (
    <Dialog open onOpenChange={(_, { open }) => { if (!open) onDismiss() }}>
      <DialogSurface aria-describedby={descriptionId}>
        <form onSubmit={submit}>
          <DialogBody>
            <DialogTitle action={<IconButton label="Close feedback" onClick={onDismiss}><Close /></IconButton>}>
              Submit feedback to {recipient}
            </DialogTitle>
            <DialogContent>
              <div className="feedback-form-fields">
                <div id={descriptionId}>
                  <div className="feedback-receipt"><CheckCircle size={16} /> Feedback recorded</div>
                  <p className="feedback-form-hint">You can close this window or share more about this response.</p>
                </div>
                <Field label="Anything you want to share? (optional)">
                  <Textarea
                    rows={4}
                    resize="vertical"
                    placeholder="Be as specific as you can so we can keep improving your experience."
                    value={comment}
                    onChange={(_, data) => setComment(data.value)}
                  />
                </Field>
                <Field label="Email address (optional)" hint={`Leave an address if you'd like ${recipient} to follow up.`}>
                  <Input type="email" placeholder="name@domain.com" autoComplete="off" value={email} onChange={(_, data) => setEmail(data.value)} />
                </Field>
              </div>
            </DialogContent>
            <DialogActions>
              <Button type="button" onClick={onDismiss}>Not now</Button>
              <Button type="submit" appearance="primary" disabled={!hasDetails}>Submit Feedback</Button>
            </DialogActions>
          </DialogBody>
        </form>
      </DialogSurface>
    </Dialog>
  )
}

export default function AgentFeedback({ agent, record, onRate, onSendDetails }) {
  const [open, setOpen] = useState(false)
  const [detailsSent, setDetailsSent] = useState(false)
  const trigger = useRef(null)

  function rate(event, rating) {
    trigger.current = event.currentTarget
    if (record?.rating !== rating) onRate(rating)
    setDetailsSent(false)
    setOpen(true)
  }

  function dismiss() {
    setOpen(false)
    // Both thumbs open one dialog. Restore focus to the actual invoking thumb.
    requestAnimationFrame(() => trigger.current?.focus())
  }

  return (
    <div className="agent-feedback" role="group" aria-label={`Rate the response from ${agent.name}`}>
      {choices.map(choice => (
        <Tooltip key={choice.value} content={choice.label} relationship="label" positioning="above">
          <IconButton
            className="feedback-thumb"
            label={choice.label}
            aria-haspopup="dialog"
            aria-pressed={record?.rating === choice.value}
            onClick={event => rate(event, choice.value)}
          >
            <choice.Outline className="feedback-thumb-outline" aria-hidden="true" />
            <choice.Filled className="feedback-thumb-fill" aria-hidden="true" />
          </IconButton>
        </Tooltip>
      ))}
      <span className="feedback-status" role="status">
        {detailsSent && <><CheckCircle size={14} /> Details sent</>}
      </span>
      {open && (
        <FeedbackDialog
          recipient={agent.feedbackRecipient || agent.name}
          record={record}
          onDismiss={dismiss}
          onSend={details => {
            onSendDetails(details)
            setDetailsSent(true)
            dismiss()
          }}
        />
      )}
    </div>
  )
}
