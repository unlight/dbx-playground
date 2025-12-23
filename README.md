# dbx-playground

## Start

```
npm install eventdbx -g
dbx start --foreground --data-dir data

$env:EVENTDBX_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJFZERTQSIsImtpZCI6ImtleS0yMDI1MTIxMzA4MjkwMCJ9.eyJpc3MiOiJldmVudGRieDovL3NlbGYiLCJhdWQiOiJldmVudGRieC1jbGllbnRzIiwic3ViIjoiY2xpOmJvb3RzdHJhcCIsImp0aSI6ImM5OTQ4ODFkLTQ2ZDEtNDFjZC05MWEwLTBjZjA5NTdmOGE4MiIsImlhdCI6MTc2NTYyMDk0NiwiZXhwIjoxNzY1NjI4MTQ2LCJncm91cCI6ImNsaSIsInVzZXIiOiJyb290IiwiYWN0aW9ucyI6WyIqLioiXSwicmVzb3VyY2VzIjpbIioiXSwiaXNzdWVkX2J5IjoiY2xpLWJvb3RzdHJhcCIsImxpbWl0cyI6eyJ3cml0ZV9ldmVudHMiOm51bGwsImtlZXBfYWxpdmUiOmZhbHNlfSwidGVuYW50cyI6W119.1OA_upoA-EfUgi-qxUTo-p__XrkoVwQnBsTHDMuVv2JhuPaCt6E4-krlAoZHs0EgT6yrk9S7Obpo4BvtF7p0Cw'
```

## Run with docker

```
# Pull the latest published release
docker pull thachp/eventdbx:latest

# Start the daemon with persistent storage and required ports
docker run --name eventdbx --publish 7070:7070 --publish 6363:6363 --volume "$PWD/data:/var/lib/eventdbx" thachp/eventdbx:latest
docker run -d -it --publish 7070:7070 --publish 6363:6363 --volume "$PWD/data:/var/lib/eventdbx" thachp/eventdbx:latest

```

## Playground

```
npx vitest --hideSkippedTests --no-file-parallelism --testTimeout=0 readme.spec.ts
```

## Resources

- https://github.com/eventdbx/eventdbx
