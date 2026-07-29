package dev.misfit.Authentication.exceptions;

public class ResourceNotFoundException extends RuntimeException{
    public ResourceNotFoundException(String message){
        super(message);
    }

    public ResourceNotFoundException() {
        super("Resource not found!!");
    }
}
