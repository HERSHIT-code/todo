import React, { useContext, useState } from 'react'
import { v4 } from "uuid"
import NotesContext from "../context"
import { toast } from "react-toastify"
import { useTranslation } from 'react-i18next'

const Modal = ({ currentNote, isEdit, isDel, deleteNote }) => {
    const { t } = useTranslation()    
    const { addOrChangeHandler, closeModalHandler } = useContext(NotesContext)
    
    const [title, setTitle] = useState(currentNote?.title ?? '')
    const [content, setContent] = useState(currentNote?.text ?? '')
      const izmen = isEdit ? 'edited' : 'notEdited'
    
    const addOrChangeNote = () => {
        if(isDel == true){
                deleteNote()
                closeModalHandler()

        }else{
            if(title.length > 2 && content.length > 2) {
                const note = {
                    id: currentNote?.id ?? v4(),
                    title: title,
                    text: content,
                    date: new Date().toLocaleDateString(),
                    edited : izmen
                    
                }
    
                
                addOrChangeHandler(note)
                closeModalHandler()
                let msg = currentNote?.id ? t('editNote') : t('addNote')
                toast.success(msg, {
                    position: 'top-right',
                    autoClose: 1000
                })
            }else {
                toast.warning(t('warn'), {
                    position: 'top-right',
                    autoClose: 1000
                })
            }
        }
        
    }
    
  
    
    
  return (
    <>
        <div className="modal"  onClick={() => closeModalHandler()}>
            <div className="modal__box" onClick={(event) => event.stopPropagation()}>
                <h2 className="modal__box-title">
                    {!isDel ? isEdit ? t('modalText2'): t('modalText1') : t('modalText3')}
                </h2>
                {isDel ? "" :  <div className="modal__box-fields">
                    <label>
                        <input 
                            type="text" 
                            placeholder="Title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                        />
                        <span>Title</span>
                    </label>
                    <label>
                        <input 
                            type="text" 
                            placeholder="Content"
                            value={content}
                            onChange={(event) => setContent(event.target.value)}
                        />
                        <span>Content</span>
                    </label>
                </div> }
                
                <div className="modal__box-btns">
                    <button onClick={() => closeModalHandler()} className="modal__box-btn red">{t('back')}</button>
                    <button onClick={() => addOrChangeNote()} className="modal__box-btn blue">
                        {!isDel ? isEdit ? t('edit') : t('add') : t('delete')}
                    </button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Modal