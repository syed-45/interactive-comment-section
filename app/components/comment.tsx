import { useState } from "react"
import { CommentMain } from "./comment-main"
import { LikeDislikeCounter } from "./like-dislike-counter"
import { Replies } from "./replies"
import { WriteReply } from "./write-reply"
import { EditDeleteBtns } from "./edit-delete-btns"
import { ReplyBtn } from "./reply-btn"
import { ICommentProps } from "../types"

export const Comment = ({id, comment, date, name, numOfLikes, isOwnComment, deleteFn, replies, replyFn}: ICommentProps) => {
    const [isReplyOpen, setIsReplyOpen] = useState(false)
    const [isEditable, setIsEditable] = useState(false)

    return (
      <>
        <div className="bg-white flex flex-col-reverse sm:flex-row items-center justify-center rounded-lg w-full shadow-xs p-3 sm:p-6 mb-3">
          <div className="w-full sm:w-auto flex justify-between sm:block px-3 sm:px-0">
            <LikeDislikeCounter 
              commentId={id}
              numOfLikes={numOfLikes} 
            />
            <div className="sm:hidden flex">
              {isOwnComment 
              ? <EditDeleteBtns
                  isEditable={isEditable} 
                  setIsEditable={setIsEditable}
                  id={id}
                  deleteFn={deleteFn}
                /> 
              : <ReplyBtn onReplyClick={() => setIsReplyOpen(prev => !prev)}/>}
            </div>
          </div>
          <CommentMain
            id={id}
            comment={comment}
            date={date}
            name={name}
            isOwnComment={isOwnComment}
            deleteFn={deleteFn}
            setIsReplyOpen={setIsReplyOpen}
            isReplyOpen={isReplyOpen}
            isEditable={isEditable}
            setIsEditable={setIsEditable}
          />         
        </div>
        {replies?.length > 0 && 
        <Replies 
          replies={replies} 
          deleteFn={deleteFn}
          replyFn={replyFn}
          />}
        {<WriteReply 
          isReplyOpen={isReplyOpen} 
          setIsReplyOpen={setIsReplyOpen} 
          replyFn={replyFn} 
          id={id}
        />}
      </>
    )
}