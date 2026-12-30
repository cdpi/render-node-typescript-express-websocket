
type Success<T = {}> = ({ok: true} & T);

type Failure = {ok: false; error: string};

type Result<T = {}> = | Success<T> | Failure;

type Ack<T = {}> = (response: Result<T>) => void;

type Exchange<T, R = {}> = (data: T, callback: Ack<R>) => void;

export
	{
	Success,
	Failure,
	Result,
	Ack,
	Exchange
	};
