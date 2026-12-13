import process from 'node:process'

process.env.BIND_HOST = '127.0.0.1'
process.env.PORT = process.env.PORTFOLIO_CMS_PROXY_PORT || '8081'
process.env.MODE = 'fs'
process.env.GIT_REPO_DIRECTORY = process.cwd()
await import('decap-server')
