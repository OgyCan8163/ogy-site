-- One row per question asked to Nellie, written by src/app/api/chat/route.ts.
-- Raw questions and answers stay private; the public /nellie page only shows aggregates.
create table if not exists chat_turns (
  id                bigint generated always as identity primary key,
  created_at        timestamptz not null default now(),
  conversation_id   uuid,                      -- random id per chat session (from the browser)
  turn_index        smallint,                  -- 1 = first question in that conversation
  source            text not null default 'typed' check (source in ('suggestion', 'typed')),
  page              text,                      -- path the visitor was on, e.g. '/' or '/work/olli-answers'
  question          text not null,
  answer            text,
  topic             text not null default 'Other',
  deferred          boolean not null default false,  -- Nellie said she didn't know / pointed to Ogy
  status            smallint not null,         -- 200 ok, 429 AI busy, 499 visitor left, 502 AI error
  error             text,
  model             text,
  ttft_ms           integer,                   -- time to first token
  latency_ms        integer,                   -- time to the full answer
  prompt_tokens     integer,
  completion_tokens integer,
  finish_reason     text,
  visitor_hash      text                       -- salted hash of the IP; raw IPs are never stored
);

create index if not exists chat_turns_created_at_idx on chat_turns (created_at);
create index if not exists chat_turns_conversation_idx on chat_turns (conversation_id);
