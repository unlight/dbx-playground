# dbx-playground

## Start

```
npm install eventdbx -g
# Get token
npx dbx token bootstrap --stdout

$env:EVENTDBX_TOKEN = ''

dbx start --foreground --data-dir data
```

## Run with docker

```
# Pull the latest published release
docker pull thachp/eventdbx:latest

# Start the daemon with persistent storage and required ports
docker run --name eventdbx --publish 7070:7070 --publish 6363:6363 --volume "$PWD/data:/var/lib/eventdbx" thachp/eventdbx:latest
docker run -d -it --publish 7070:7070 --publish 6363:6363 --volume "$PWD/data:/var/lib/eventdbx" thachp/eventdbx:latest

# check status:
npx dbx status

# Or
docker-compose up -d
docker exec -it eventdbx sh
dbx token bootstrap --stdout
```

## Playground

```
npx vitest --hideSkippedTests --no-file-parallelism --testTimeout=0 readme.spec.ts
```

## Assistance

- https://chat.deepseek.com/a/chat/s/588f4077-f44d-42d1-8d9a-670ef65118cd
- https://chatgpt.com/c/697f8f54-7de0-832f-b8d0-f7c52a1b884c

## Resources

- https://github.com/eventdbx/eventdbx
