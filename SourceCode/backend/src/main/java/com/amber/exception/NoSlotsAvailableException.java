package com.amber.exception;

/** The chosen package has no open slots this month; a kind of conflict, so it is mapped to HTTP 409. */
public class NoSlotsAvailableException extends ConflictException {

    public NoSlotsAvailableException(String packageName) {
        super(packageName + " is fully booked for this month");
    }
}
