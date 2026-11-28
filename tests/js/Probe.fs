/// Calls the hibernatable WebSocket helpers from F#, so the Emit and erased-union code is baked at a real call site.
/// The .NET tests cannot see this: Fable erases U2, and pair / upgrade are JS only
module Fidelity.CloudEdge.Tests.Js.Probe

open Fable.Core
open Fidelity.CloudEdge.DurableObjects
open Fidelity.CloudEdge.DurableObjects.Helpers

let split (message: U2<string, JS.ArrayBuffer>) : string =
    match message with
    | WebSocket.Text text -> "text:" + text
    | WebSocket.Binary bytes -> "binary:" + string bytes.byteLength

let ends () : obj[] =
    let pair = WebSocket.pair ()
    [| box pair.client; box pair.server |]

let upgrade (client: WebSocket) : obj = box (WebSocket.upgrade client)

let autoResponse (request: string) (response: string) : obj =
    box (WebSocket.autoResponse request response)
