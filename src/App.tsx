import {createSignal} from 'solid-js'
import solidLogo from './assets/solid.svg'
import viteLogo from '/vite.svg'
import './App.css'

import {Button} from '~/components/ui/button';
import {Text} from '~/components/ui/text';
import {Card} from '~/components/ui/card';
import {css, cva} from "~/styled-system/css";
import {Flex, VStack} from "~/styled-system/jsx";

const logoStyle = cva({
    base: {
        height: "8rem",
        padding: "1.5rem",
        willChange: "filter",
        transition: "filter 300ms",
        "_hover": {
            filter: "drop-shadow(0 0 2em #646cffaa)"
        }
    },
    variants: {
        solid: {
            true: {
                "_hover": {
                    filter: "drop-shadow(0 0 2em #4f4fffaa)"
                }
            }
        }
    },
})

function App() {
    const [count, setCount] = createSignal(0)

    return (
        <>
            <Flex alignItems="center" justifyContent="center" padding="4" bg="bg.surface">
                <Card.Root class={css({
                    alignSelf: "center",
                    alignContent: "center",
                    textAlign: "center",
                    maxWidth: "md",
                })}>
                    <Card.Header alignItems="center" alignSelf="center">
                        <Card.Title class={css({fontSize: "5xl"})}>
                            Vite + Solid + TS
                        </Card.Title>
                        <Card.Description>
                            <Flex alignItems="center" alignSelf="center" gap="4" mt="4">
                                <a href="https://vite.dev" target="_blank">
                                    <img src={viteLogo} class={logoStyle()} alt="Vite logo"/>
                                </a>
                                <a href="https://solidjs.com" target="_blank">
                                    <img src={solidLogo} class={logoStyle({solid: true})} alt="Solid logo"/>
                                </a>
                            </Flex>
                        </Card.Description>
                    </Card.Header>
                    <VStack>
                        <Button onClick={() => setCount((count) => count + 1)}>
                            count is {count()}
                        </Button>
                        <Text size="md" mt="4">
                            Edit <code>src/App.tsx</code> and save to test HMR
                        </Text>
                    </VStack>
                    <Text color="fg.muted" size="xs" mt="2">
                        Click on the Vite and Solid logos to learn more
                    </Text>
                </Card.Root>
            </Flex>
        </>
    )
}

export default App
