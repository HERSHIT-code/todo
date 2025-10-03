import React, { useContext } from 'react'
import editIcon from '../assets/images/edit.svg'
import delIcon from '../assets/images/del.svg'
import NotesContext from "../context"
import { useTranslation } from 'react-i18next'

const NotesItem = ({ note, view,  }) => {
  
  const { deleteNoteHandler, editNoteHandler } = useContext(NotesContext)
  
  const notesItemInfoClass = `notes__item-info ${!view ? 'active' : ''}`
  const { t } =useTranslation()
  return (
    <>
      <div className="notes__item">
        <div className={notesItemInfoClass}>
          <p className={note.edited}>{t('edited')}</p>
          <h2 className="notes__item-title">{note.title}</h2>
          <span className="notes__item-date">{note.date}</span>
        </div>
        <p className="notes__item-text">{note.text}</p>
        <div className="notes__item-btns">
          <button className="notes__item-btn blue" onClick={() => editNoteHandler(note)}>
            <img src={editIcon} alt="" />
            <span>{t('edit')}</span>
          </button>
          <button className="notes__item-btn red" onClick={() => deleteNoteHandler(note)}>
            <img src={delIcon} alt="" />
            <span> {t('delete')} </span>
          </button>
        </div>
      </div>
    </>
  )
}

export default NotesItem