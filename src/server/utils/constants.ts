import { getRootHost } from '@dargmuesli/nuxt-vio/shared/utils/networking'

export const GET_CSP = ({ siteUrl }: { siteUrl: URL }) => {
  const domainTldPort = IS_IN_FRONTEND_DEVELOPMENT
    ? PRODUCTION_HOST
    : getRootHost(siteUrl.host)

  return {
    // TrapParty
    'connect-src': [`https://trapparty-postgraphile.${domainTldPort}/graphql`],
    'font-src': ["'self'"], // og-image
    'report-to': 'sentry',
  }
}
