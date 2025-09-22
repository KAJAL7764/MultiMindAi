import React from 'react'
import Markdown from 'react-markdown'


export default function CreationItem( {item}) {


  const [expanded, setExpanded] = React.useState(false);


  return (
    <div>
      <div onClick={() => setExpanded(!expanded)} className="p-4 max-w-5xl text-sm border border-gray-400 rounded-lg cursor-pointer" >
        <div className="flex justify-between items-center gap-4">
            <div>
                <h2>{item.prompt}</h2>
                <p className='text-gray-600'>{item.type} - {new Date(item.created_at).toLocaleDateString()}</p>
            </div>
                <button className="text-white bg-gray-600 hover:bg-gray-700 px-4 py-1 rounded-full text-xl">{item.type}</button>

        </div>
        {expanded && (
          <div className="mt-4">
            {item.type === 'image' ? (
              <div>
                <img src={item.content} alt="image" className="max-w-full h-auto rounded-lg" />
              </div>
            ) : (
              <div className='text-gray-600 mt-3 h-full overflow-y-scroll text-sm text-white'>
                <div className="reset-tw">
                  <Markdown>{item.content}</Markdown>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
