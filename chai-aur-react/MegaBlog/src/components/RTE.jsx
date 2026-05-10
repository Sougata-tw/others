import { memo } from 'react';
import { Editor } from '@tinymce/tinymce-react';
import { Controller } from 'react-hook-form';
const RTE = ({name, control, label, defaultValue=''}) => {
  return (
   <div className='w-full'>
        {label && <label className='inline-block mb-1 pl-1'>{label}</label>}
        <Controller 
            name={name || 'content'}
            render={({field:{onChange}})=>(
                <Editor 
                    initialValue={defaultValue}
                    init={{
                        height:500,
                        menubar:false,
                        plugins:[
                            'advlist autolink list link image charmap print preview anchor',
                            'searchreplace visualblocks code fullscreen'
                        ],
                    }}  
                    onEditorChange={onChange}
                />
            )}  
        />
   </div>
  );
};

export default memo(RTE);