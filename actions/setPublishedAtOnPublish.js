import {useDocumentOperation} from 'sanity'

// Wraps the built-in Publish action for blog posts: if "Published at" is
// empty, it's set to now before publishing. Drafts created by the dashboard's
// Blog Assist have no date, and a post published without one shows no date
// on the site, sorts above every dated post, and gives Google no
// datePublished. A date that's already set (including a future one, which
// schedules the post) is left alone.
export function setPublishedAtOnPublish(originalPublishAction) {
  function PublishWithDate(props) {
    const original = originalPublishAction(props)
    const {patch} = useDocumentOperation(props.id, props.type)

    if (!original) return original

    return {
      ...original,
      onHandle: () => {
        if (!props.draft?.publishedAt) {
          patch.execute([{setIfMissing: {publishedAt: new Date().toISOString()}}])
        }
        original.onHandle?.()
      },
    }
  }
  return PublishWithDate
}
