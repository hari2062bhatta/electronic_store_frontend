


const Chat=()=>{


    return <div className="flex h-full w-full justify-center items-center">
        <div className=" flex  flex-col mt-20 border-2 h-fit w-96">
            <div className="font-bold "> hello</div>
            <div className="border m-2 rounded-md  flex gap-2 p-2">
                <input className="outline-none w-full  text-sm m-2 " placeholder="ask anything"  autoFocus/>
            <button className="bg-green-400 text-sm p-2 rounded-xl cursor-pointer">Send</button>
            </div>
        </div>
    </div>

}

export default Chat;