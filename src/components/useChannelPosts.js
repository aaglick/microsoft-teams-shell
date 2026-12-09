import { useState } from 'react'
import { channelPostsByContact, currentUser, defaultGithubModel } from '../data'

const storageKey = 'teams-shell:channel-threads:v1'
const isSettings = (text) => /^@github\s+settings$/i.test(text.trim())

export default function useChannelPosts(channelId) {
  const [channels, setChannels] = useState(() => JSON.parse(localStorage.getItem(storageKey)) || {})
  const channel = channels[channelId] || { repository: '', posts: [], threads: {} }
  const defaultModel = channel.model || defaultGithubModel
  const posts = [...(channelPostsByContact[channelId] || []), ...channel.posts].map(post => ({
    ...post,
    replies: [...(post.replies || []), ...(channel.threads[post.id]?.replies || [])].filter(reply =>
      reply.recipientId ? reply.recipientId === currentUser.id : reply.senderId !== 'github'
    ),
  }))

  function persist(next) {
    const updated = { ...channels, [channelId]: next }
    localStorage.setItem(storageKey, JSON.stringify(updated))
    setChannels(updated)
  }

  function send(text, time, postId) {
    const message = { id: crypto.randomUUID(), senderId: 'me', text, time }
    const id = postId || message.id
    const thread = channel.threads[id] || {
      repository: postId ? '' : channel.repository,
      model: postId ? defaultGithubModel : defaultModel,
      replies: [],
    }
    const replies = postId ? [...thread.replies, message] : []
    if (isSettings(text)) {
      replies.push({ id: crypto.randomUUID(), senderId: 'github', recipientId: currentUser.id, isPrivate: true, time, cards: [{ type: 'github-settings' }] })
    }
    persist({
      ...channel,
      posts: postId ? channel.posts : [...channel.posts, message],
      threads: { ...channel.threads, [id]: { ...thread, replies } },
    })
    return { id, openSettings: isSettings(text) }
  }

  function settingsFor(id) {
    const thread = channel.threads[id]
    if (!thread) return null
    return {
      repository: channel.repository,
      model: defaultModel,
      finish(replyId, selection) {
        const model = selection?.model || defaultModel
        const text = selection
          ? `Channel defaults saved for new conversations. Repository: ${selection.repository || 'Not set'}. Model: ${model}.`
          : 'Settings unchanged.'
        const replies = thread.replies.map(reply => reply.id === replyId && reply.recipientId === currentUser.id ? { ...reply, cards: undefined, text } : reply)
        persist({
          ...channel,
          repository: selection?.repository ?? channel.repository,
          model,
          threads: { ...channel.threads, [id]: { ...thread, replies } },
        })
      },
    }
  }
  return { posts, send, settingsFor }
}
