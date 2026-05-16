import logging
import sys


def setup_logging(debug: bool = False) -> None:
    """
    Configure root logger.

    - DEBUG mode  → human-readable coloured output at DEBUG level
    - Production  → compact output at INFO level
    """
    level = logging.DEBUG if debug else logging.INFO

    fmt = (
        "%(asctime)s | %(levelname)-8s | %(name)s:%(lineno)d — %(message)s"
        if debug
        else "%(asctime)s | %(levelname)-8s | %(message)s"
    )

    logging.basicConfig(
        level=level,
        format=fmt,
        datefmt="%Y-%m-%d %H:%M:%S",
        stream=sys.stdout,
        force=True,
    )

    # Silence noisy third-party loggers in production
    if not debug:
        logging.getLogger("httpx").setLevel(logging.WARNING)
        logging.getLogger("httpcore").setLevel(logging.WARNING)
        logging.getLogger("openai").setLevel(logging.WARNING)

    logging.getLogger(__name__).debug("Logging initialised at level %s", logging.getLevelName(level))
